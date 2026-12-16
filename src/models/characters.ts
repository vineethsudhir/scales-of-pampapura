import { Kit, rng } from './kit.ts';
import type { PalKey } from './palette.ts';
import type { BuilderMap, CharacterId, ModelBuilder } from './types.ts';

const sides = [-1, 1];
const quarterTurn = Math.PI / 2;
const hip = .57, shoulder = 1.07, neck = 1.14, reach = .35, palm = -.46;

interface Dress {
  top: PalKey;
  bottom: PalKey;
  belt: PalKey;
  skin?: PalKey;
  hair?: PalKey;
  shoes?: PalKey;
  skirt?: number;
  sleeves?: boolean;
}

// All costume details use joint-local coordinates. Keep the limbs independent
// of the torso so the walker can swing them and bob the torso separately.
function person({ top, bottom, belt, skin = 'skin2', hair = 'ink', shoes = 'woodDark', skirt, sleeves = true }: Dress) {
  const body = new Kit(), head = new Kit(), root = new Kit();
  body.cyl(.306, .247, .5, top, { y: .06, s: [1, 1, .77] }, 8)
    .cyl(.29, .3, .13, belt, { y: .025, s: [1, 1, .84] }, 8)
    .box(.21, .18, .23, skin, { y: .49 });
  if (skirt) body.cyl(.27, skirt, .52, bottom, { y: -.43, s: [1, 1, .85] }, 8);

  head.prism([[-.17, .03], [-.26, .13], [-.26, .302], [-.16, .36], [.16, .36], [.26, .302], [.26, .13], [.17, .03]],
    .46, skin, { z: .024 })
    .cyl(.215, .338, .19, hair, { y: .33, ry: Math.PI / 8 }, 8)
    .ball(.32, hair, { y: .294, z: -.136, s: [1.06, .804, .586] }, 0);
  for (const s of sides) head.box(.08, .1, .08, 'ink', { x: s * .128, y: .17, z: .23 });

  function arm() {
    return new Kit().box(.166, .33, .19, skin, { y: -.44, z: .049, rx: -.14 })
      .box(.21, .26, .26, sleeves ? top : skin, { y: -.2 })
      .ball(.135, skin, { y: palm, z: .11 }, 0);
  }
  function leg() {
    return new Kit().box(.229, .48, .29, bottom, { y: -.47 })
      .box(.244, .145, .398, shoes, { y: -hip, z: .065 });
  }
  const armL = arm(), armR = arm(), legL = leg(), legR = leg();
  // Finish only after props and headwear have been attached to their joints.
  function assemble() {
    return root.part('body', body, { y: hip }).part('head', head, { y: neck })
      .part('armL', armL, { x: reach, y: shoulder }).part('armR', armR, { x: -reach, y: shoulder })
      .part('legL', legL, { x: .135, y: hip }).part('legR', legR, { x: -.135, y: hip })
      .anchor('hand', -reach, shoulder + palm, .11);
  }
  return { body, head, armL, armR, legL, legR, assemble };
}

function turban(head: Kit, color: PalKey, trim: PalKey, tall = false) {
  head.cyl(.344, .326, tall ? .37 : .21, color, { y: .42, s: [1, 1, .97] }, 9)
    .cyl(.37, .357, .13, color, { y: .38, rz: .19 }, 9)
    .cyl(.357, .368, .09, trim, { y: .47, rz: -.15 }, 9)
    .ball(.29, color, { y: tall ? .77 : .6, s: [1.16, .49, 1.09] }, 0);
}

function shawl(body: Kit, cloth: PalKey, border: PalKey) {
  body.box(.225, .63, .12, cloth, { x: -.17, y: .084, z: .2, rz: -.61 })
    .box(.08, .62, .13, border, { x: -.243, y: .124, z: .205, rz: -.61 })
    .box(.2, .57, .16, cloth, { x: .17, y: .03, z: -.17 });
}

function bun(head: Kit, color: PalKey) {
  head.ball(.19, color, { y: .25, z: -.33, s: [1.11, 1, .97] }, 0)
    .cyl(.18, .18, .08, 'gold', { y: .25, z: -.31, rx: quarterTurn }, 8);
}

function wheel(radius: number) {
  const k = new Kit();
  const step = Math.PI / 6, rim = radius - .11;
  for (let i = 0; i < 12; i++) {
    const a = step * i;
    k.box(.17, .11, 2 * radius * Math.tan(step / 2), 'woodDark',
      { y: rim * Math.cos(a), z: rim * Math.sin(a), rx: a });
  }
  for (let i = 0; i < 4; i++) {
    const a = i * Math.PI / 4;
    k.box(.09, rim * 2 + .1, .09, 'ochreDark', { y: -(rim + .05) * Math.cos(a), z: -(rim + .05) * Math.sin(a), rx: a });
  }
  return k.cyl(.145, .145, .27, 'iron', { x: -.135, rz: -quarterTurn });
}

function drayOx() {
  const ox = new Kit();
  ox.ball(1, 'ox', { y: 1.03, s: [.56, .63, 1.08] })
    .ball(.41, 'ox', { y: 1.49, z: .32, s: [.91, 1.1, .89] })
    .ball(.42, 'ox', { y: 1.35, z: .91, s: [.85, 1.16, 1.07] })
    .box(.51, .28, .25, 'graniteDark', { z: 1.22, y: 1.03 })
    .box(.66, .11, .47, 'terracotta', { z: 1.09, y: 1.28 })
    .box(.11, .81, .12, 'woodDark', { y: .5, z: -1, rx: .2 })
    .box(1.8, .17, .21, 'wood', { y: 1.38, z: .6 });
  for (const s of sides) {
    ox.cone(.116, .78, 'cream', { x: .212 * s, y: 1.59, z: .88, rz: -.55 * s, rx: -.24 }, 6)
      .box(.28, .133, .2, 'ox', { x: .369 * s, y: 1.46, z: .93, rz: s * .26 })
      .box(.09, .09, .09, 'ink', { x: .185 * s, y: 1.41, z: 1.226 });
    for (const t of sides) {
      const x = .277 * s, z = .57 * t;
      ox.cyl(.163, .107, .87, 'ox', { x, y: .13, z }, 6)
        .box(.216, .15, .239, 'iron', { x, z });
    }
  }
  return ox;
}

function cart(root: Kit, drawn: boolean) {
  const z = drawn ? -4.22 : -1.77;
  const radius = drawn ? .78 : .5;
  const width = drawn ? 1.79 : 1.38, length = drawn ? 2.15 : 1.64;
  const bed = radius + .23;
  root.box(width + .46, .13, .14, 'iron', { y: radius - .065, z })
    .box(width, .17, length, 'wood', { y: bed - .17, z });
  for (const s of sides) {
    root.part(s > 0 ? 'wheelL' : 'wheelR', wheel(radius), { x: s * (width / 2 + .116), y: radius, z })
      .box(.11, .26, length, 'woodDark', { x: s * (width / 2 - .055), y: bed, z })
      .box(width, .21, .1, 'woodDark', { y: bed, z: z + s * (length / 2 - .05) });
    if (drawn) {
      root.box(.126, .145, 2.57, 'wood', { x: .78 * s, y: 1.09, z: -2.48, rx: -.265 });
    } else {
      root.box(.105, .115, 1.69, 'wood', { x: reach * s, y: .549, z: -.642 });
    }
  }
  const cargo = new Kit();
  for (const s of sides) {
    cargo.box(width * .41, .6, length * .81, s > 0 ? 'road' : 'sand', { x: s * width * .213 });
    for (const t of sides) cargo.box(width * .422, .62, .102, 'trunk', { x: s * width * .213, z: t * length * .21 });
    cargo.cyl(.259, .259, width * .84, s > 0 ? 'indigo' : 'turmeric',
      { x: -width * .42, y: .83, z: s * .277, rz: -quarterTurn });
  }
  root.part('cargo', cargo, { y: bed, z });
  if (drawn) {
    root.part('ox', drayOx(), { z: -1.84 });
    root.box(.08, .08, .79, 'wood', { x: -reach, y: .91, z: -.32, rx: .79 });
  }
}

const trader: ModelBuilder = ({ variant = 'backpack' } = {}) => {
  const p = person({ top: 'cream', bottom: 'cream', belt: 'turmeric', shoes: 'skin2' });
  turban(p.head, 'vermilion', 'gold');
  p.head.box(.166, .37, .13, 'vermilion', { x: -.27, y: .09, z: -.19, rz: -.15 });
  shawl(p.body, 'terracotta', 'gold');
  for (const leg of [p.legL, p.legR]) leg.cyl(.188, .138, .34, 'cream', { y: -.36 }, 6);
  const root = p.assemble();
  if (variant === 'backpack') {
    const pack = new Kit().box(.64, .57, .47, 'ochre', { y: .02 })
      .cyl(.167, .167, .765, 'indigo', { x: -.382, y: .71, rz: -quarterTurn });
    for (const x of [-.203, .203]) pack.box(.091, .88, .493, 'woodDark', { x });
    root.part('cargo', pack, { y: .59, z: -.428 });
  } else cart(root, variant === 'oxcart');
  return root.finish('player_trader');
};

const elder: ModelBuilder = () => {
  const p = person({ top: 'terracotta', bottom: 'turmeric', belt: 'gold', skirt: .46, hair: 'cream', skin: 'skin1' });
  shawl(p.body, 'turmeric', 'rose');
  bun(p.head, 'cream');
  p.body.cyl(.444, .46, .093, 'terracotta', { y: -.43, s: [1, 1, .86] });
  p.armL.box(.34, .435, .16, 'woodDark', { x: -.024, y: -.62, z: .23, rz: -.17 })
    .box(.34, .09, .18, 'gold', { x: .017, y: -.48, z: .23, rz: -.17 });
  return p.assemble().finish('npc_guild_elder');
};

const portuguese: ModelBuilder = () => {
  const p = person({ top: 'ink', bottom: 'ink', belt: 'terracotta', skin: 'skin3' });
  for (const leg of [p.legL, p.legR]) leg.ball(.21, 'schist', { y: -.112, s: [.9, 1.14, 1.1] }, 0);
  for (const arm of [p.armL, p.armR]) arm.ball(.18, 'ink', { y: -.068 }, 0);
  p.body.cyl(.32, .238, .115, 'cream', { y: .45 }, 8);
  p.head.cyl(.427, .43, .094, 'ink', { y: .41 }, 10)
    .cyl(.255, .317, .15, 'ink', { y: .49 }, 10)
    .prism([[-.22, .17], [0, 0], [.22, .17], [.22, .23], [-.22, .23]], .18, 'pepper', { y: -.13, z: .18 })
    .ball(.158, 'vermilion', { x: .32, y: .63, z: .095, s: [.77, 1.76, .58], rz: -.59 }, 0)
    .box(.09, .31, .09, 'gold', { x: .21, y: .46, z: .18, rz: -.56 });
  return p.assemble().finish('npc_portuguese');
};

const italian: ModelBuilder = () => {
  const p = person({ top: 'rose', bottom: 'rose', belt: 'woodDark', skirt: .364, skin: 'skin3', hair: 'woodDark' });
  p.head.ball(.35, 'rose', { y: .515, x: -.071, s: [1.17, .55, 1.07], rz: -.2 }, 0)
    .cyl(.31, .314, .105, 'pepper', { y: .383 });
  for (const s of sides) {
    p.body.box(.112, .41, .11, 'plaster', { x: s * .068, y: .166, z: .211, rz: -s * .315 });
  }
  p.body.box(.12, .465, .096, 'pepper', { y: -.404, z: .239, rx: -.188 });
  p.armR.cyl(.119, .119, .68, 'cream', { x: -.032, y: -.711, z: .244, rz: -.22 })
    .cyl(.13, .13, .114, 'terracotta', { x: .022, y: -.472, z: .244, rz: -.22 });
  return p.assemble().finish('npc_italian');
};

const persian: ModelBuilder = () => {
  const p = person({ top: 'verdigris', bottom: 'verdigris', belt: 'gold', skirt: .39 });
  turban(p.head, 'cream', 'ochreLight', true);
  p.head.ball(.106, 'gemCyan', { y: .53, z: .35 }, 0)
    .cyl(.225, .081, .196, 'ink', { y: -.08, z: .14 }, 6);
  p.body.box(.123, .426, .104, 'gold', { x: .125, y: -.29, z: .244, rx: -.12, rz: .22 });
  for (const arm of [p.armL, p.armR]) arm.cyl(.119, .153, .285, 'verdigris', { y: -.366, z: .039 }, 6);
  return p.assemble().finish('npc_persian');
};

const guard: ModelBuilder = () => {
  const p = person({ top: 'schist', bottom: 'indigo', belt: 'woodDark', skin: 'skin1' });
  shawl(p.body, 'indigo', 'gold');
  p.head.cone(.343, .487, 'iron', { y: .415 }, 8)
    .cyl(.34, .35, .092, 'ochre', { y: .371 });
  p.armL.cyl(.322, .322, .113, 'iron', { x: -.09, y: -.361, z: .21, rx: quarterTurn }, 10)
    .cyl(.264, .264, .085, 'indigo', { x: -.09, y: -.361, z: .304, rx: quarterTurn }, 10)
    .ball(.115, 'gold', { x: -.09, y: -.361, z: .387 }, 0);
  p.armR.cyl(.047, .047, 1.675, 'wood', { y: -1.024, z: .204 }, 6)
    .cone(.115, .37, 'dressedStone', { y: .633, z: .204 }, 5);
  return p.assemble().finish('npc_royal_guard');
};

const scholar: ModelBuilder = () => {
  const p = person({ top: 'skin2', bottom: 'cream', belt: 'ochre', sleeves: false, shoes: 'skin2' });
  shawl(p.body, 'cream', 'ochreLight');
  p.head.ball(.146, 'ink', { y: .532, z: -.163 }, 0);
  for (const s of sides) {
    p.body.box(.337, .105, .28, 'sand', { x: s * .17, y: .007, z: .302, rx: .42, rz: s * .17 })
      .box(.092, .124, .29, 'ochreDark', { x: s * .27, y: .019, z: .304, rx: .42, rz: s * .17 });
  }
  return p.assemble().finish('npc_scholar_poet');
};

const broker: ModelBuilder = ({ variant = 'saraf' } = {}) => {
  const costumes: Record<string, Dress> = {
    saraf: { top: 'cream', bottom: 'ochreDark', belt: 'gold' },
    weaver: { top: 'indigo', bottom: 'cream', belt: 'terracotta' },
    caravaneer: { top: 'trunk', bottom: 'pepper', belt: 'ochreLight', skin: 'skin1' },
    musician: { top: 'rose', bottom: 'rose', belt: 'gold', skirt: .418 },
  };
  const p = person(costumes[variant] ?? costumes.saraf!);
  if (variant === 'musician') {
    shawl(p.body, 'gold', 'rose');
    bun(p.head, 'ink');
    // Pear-shaped resonator, smaller gourd and a raised fretted neck.
    p.body.ball(.235, 'wood', { x: -.275, y: .037, z: .31, s: [1.16, 1, .78] }, 0)
      .ball(.148, 'ochreDark', { x: .222, y: .217, z: .315 }, 0)
      .box(.116, .972, .142, 'woodDark', { x: -.282, y: .078, z: .353, rz: -.96 })
      .ball(.097, 'gold', { x: .506, y: .642, z: .36 }, 0);
    for (let i = 0; i < 4; i++) p.body.box(.141, .08, .08, 'gold', { x: .037 + .103 * i, y: .295 + .072 * i, z: .422, rz: -.96 });
  } else if (variant === 'caravaneer') {
    turban(p.head, 'pepper', 'wood');
    p.body.ball(.32, 'road', { y: .186, z: -.284, s: [1.26, 1.31, .76] }, 0)
      .cyl(.253, .19, .123, 'sand', { y: .479, z: -.239 })
      .cone(.23, .138, 'pepper', { y: .59, z: -.239 });
  } else if (variant === 'weaver') {
    p.head.cyl(.314, .346, .13, 'indigo', { y: .332, rz: -.087 });
    for (let i = 0; i < 3; i++) p.armL.box(.527, .15, .294, i % 2 ? 'indigo' : 'terracotta',
      { x: -.085, y: -.523 + .15 * i, z: .288 });
    p.armL.box(.102, .46, .312, 'sand', { x: -.207, y: -.53, z: .288 });
  } else {
    turban(p.head, 'ochre', 'gold');
    p.armR.box(.09, .495, .09, 'woodDark', { x: .035, y: -.507, z: .246 })
      .box(.455, .085, .089, 'gold', { x: .035, y: -.079, z: .247 });
    for (const s of sides) {
      p.armR.box(.08, .199, .08, 'wood', { x: .035 + s * .172, y: -.261, z: .246 })
        .cyl(.107, .061, .088, 'gold', { x: .035 + s * .172, y: -.33, z: .246 }, 6);
    }
  }
  return p.assemble().finish('npc_broker');
};

const farmer: ModelBuilder = ({ variant } = {}) => {
  const boatman = variant === 'ferryman';
  const p = person({ top: 'skin1', skin: 'skin1', bottom: boatman ? 'pepper' : 'cream',
    belt: boatman ? 'verdigris' : 'leafDark', sleeves: false, shoes: 'skin1' });
  if (boatman) {
    p.head.cyl(.312, .345, .121, 'verdigris', { y: .327 });
    p.armL.cyl(.06, .06, 1.95, 'ochreLight', { x: -.079, y: -1.047, z: .231, rz: -.1 }, 6);
    for (let i = 0; i < 4; i++) p.armL.cyl(.07, .07, .08, 'ochreDark',
      { x: -.07 + i * .048, y: -.96 + i * .478, z: .231, rz: -.1 }, 6);
  } else {
    turban(p.head, 'cream', 'plasterShade');
    for (let i = -2; i <= 2; i++) {
      const rz = i * .165;
      p.armR.box(.08, .58, .087, 'paddy', { x: .05, y: -.606, z: .233, rz })
        .ball(.095, 'ochreLight', { x: .05 - Math.sin(rz) * .582, y: -.606 + Math.cos(rz) * .582, z: .233, rz, s: [.81, 2, .89] }, 0);
    }
    p.armR.box(.19, .112, .141, 'wood', { x: .05, y: -.49, z: .23 });
  }
  return p.assemble().finish('npc_farmer');
};

const crowd: ModelBuilder = ({ variant = 'pilgrim', seed } = {}) => {
  const random = rng(seed);
  const skin = (['skin1', 'skin2', 'skin3'] as const)[Math.floor(random() * 3)]!;
  const costumes: Record<string, Dress> = {
    pilgrim: { top: skin, bottom: 'cream', belt: 'ochreDark', sleeves: false },
    shopper: { top: 'turmeric', bottom: 'rose', belt: 'gold', skirt: .42 },
    porter: { top: skin, bottom: 'terracotta', belt: 'cream', sleeves: false },
    foreigner: { top: 'verdigris', bottom: 'indigo', belt: 'sand', skirt: .327 },
  };
  const p = person({ ...(costumes[variant] ?? costumes.pilgrim!), skin });
  if (variant === 'shopper') {
    shawl(p.body, 'turmeric', 'rose');
    bun(p.head, 'ink');
  } else if (variant === 'porter') {
    p.head.cyl(.43, .254, .258, 'ochreDark', { y: .486 }, 8)
      .cyl(.379, .324, .083, 'road', { y: .594 }, 8)
      .cyl(.45, .438, .094, 'sand', { y: .712 }, 8)
      .cone(.408, .105, 'paddy', { y: .745 });
  } else if (variant === 'foreigner') {
    p.head.cyl(.22, .32, .26, 'indigo', { y: .39 })
      .cyl(.337, .34, .089, 'cream', { y: .36 });
  } else {
    shawl(p.body, 'ochre', 'ochreLight');
    p.head.box(.08, .133, .084, 'terracotta', { y: .273, z: .234 });
  }
  return p.assemble().finish('npc_crowd');
};

const warhorse: ModelBuilder = ({ variant } = {}) => {
  const coat = variant === 'grey' ? 'horseGrey' : 'horseBay';
  const mane = variant === 'grey' ? 'schist' : 'ink';
  const body = new Kit().ball(1, coat, { s: [.496, .51, 1.028] })
    .ball(.473, coat, { z: -.598, s: [1, 1.054, 1.086] })
    .ball(.451, coat, { z: .537, s: [1, 1.125, .915] })
    .box(.944, .17, .985, 'vermilion', { y: .333, z: -.141 })
    .box(.713, .148, .732, 'woodDark', { y: .48, z: -.132 });
  for (const s of sides) {
    body.box(.109, .652, .984, 'vermilion', { x: .44 * s, y: -.179, z: -.141 })
      .box(.122, .107, .997, 'gold', { x: .44 * s, y: -.192, z: -.141 })
      .box(.124, .386, .112, 'woodDark', { x: .45 * s, y: -.032, z: -.127 });
  }
  // Side outlines read in (forward, up), pivoting at the base of the neck.
  const head = new Kit()
    .prism([[-.31, .05], [-.27, .477], [-.083, .908], [.185, 1.144], [.527, 1.058],
      [.606, .803], [.396, .523], [.34, .119], [.203, -.212]], .493, coat, { ry: -quarterTurn })
    .prism([[-.39, .303], [-.28, .827], [.074, 1.173], [.356, 1.182], [.357, 1.02],
      [.094, .931], [-.138, .446]], .292, mane, { ry: -quarterTurn })
    .box(.46, .437, .72, coat, { y: .657, z: .59, rx: .478 })
    .box(.392, .301, .322, mane, { y: .467, z: .836, rx: .478 })
    .box(.474, .398, .11, 'gold', { y: .566, z: .812, rx: .478 })
    .box(.11, .121, .464, 'cream', { y: .962, z: .618, rx: .478 });
  for (const s of sides) {
    head.cone(.109, .267, coat, { x: s * .144, y: 1.055, z: .39, rz: -s * .166 }, 5)
      .box(.089, .1, .098, 'ink', { x: s * .221, y: .915, z: .649 })
      .box(.086, .59, .095, 'woodDark', { x: s * .235, y: .569, z: .554, rx: -.26 });
  }
  const tail = new Kit()
    .prism([[.117, -.169], [-.152, -.141], [-.44, -.906], [-.542, -.538], [-.46, .071], [-.244, .222], [.064, .14]],
      .225, mane, { ry: -quarterTurn });
  const root = new Kit().part('body', body, { y: 1.256 })
    .part('head', head, { y: 1.256, z: .375 })
    .part('tail', tail, { y: 1.464, z: -.939 });
  for (const s of sides) {
    for (const front of [true, false]) {
      const leg = new Kit().cyl(.196, .122, .612, coat, { y: -.612 }, 6)
        .cyl(.112, .087, .51, coat, { y: -1.08 }, 6)
        .cyl(.109, .115, .173, 'cream', { y: -1.13 }, 6)
        .box(.246, .163, .326, mane, { y: -1.256, z: .037 });
      root.part('leg' + (front ? 'F' : 'B') + (s > 0 ? 'L' : 'R'), leg,
        { x: s * .249, y: 1.256, z: front ? .602 : -.645 });
    }
  }
  return root.finish('warhorse');
};

export const CHARACTERS: BuilderMap<CharacterId> = {
  player_trader: trader,
  npc_guild_elder: elder,
  npc_portuguese: portuguese,
  npc_italian: italian,
  npc_persian: persian,
  npc_royal_guard: guard,
  npc_scholar_poet: scholar,
  npc_broker: broker,
  npc_farmer: farmer,
  npc_crowd: crowd,
  warhorse,
};
