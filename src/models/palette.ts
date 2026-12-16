/** The only colours models may use. Values are sRGB hex. Sampled from the ASI valley model notes. */
export const PAL = {
  // granite and earth
  graniteLight: 0xd9a877, granite: 0xc07f52, graniteRust: 0xa35d3a, graniteDark: 0x6e5347,
  dressedStone: 0xb9ac9a, schist: 0x4a4e55, sand: 0xe6cfa0, road: 0xd8b483, earth: 0x9a6a43,
  // sacred and civic masonry
  ochre: 0xe0a13a, ochreLight: 0xf2c96b, ochreDark: 0xb0722a, plaster: 0xf3e6c8, plasterShade: 0xd9c49c,
  terracotta: 0xc4603a, gold: 0xf5c542,
  // water and vegetation
  verdigris: 0x3fa796, paddy: 0x7dbb6a, leaf: 0x4f8f4a, leafDark: 0x2f6444, river: 0x2d7f9d, canal: 0x1f5f8b, trunk: 0x7a5236,
  // cloth, goods, people
  vermilion: 0xd6402b, indigo: 0x2f3f8f, turmeric: 0xf0b429, betelGreen: 0x5fa83c, rose: 0xd9688a, cream: 0xfff4dc,
  porcelainBlue: 0x3b6fb6, pepper: 0x3a2c28, gemRed: 0xc2183c, gemCyan: 0x66d9e8,
  wood: 0x8a5a33, woodDark: 0x5b3a22, iron: 0x3d4148, ink: 0x2a1d18,
  skin1: 0x8d5a3a, skin2: 0xa9714b, skin3: 0xdca27a, horseBay: 0x7b4526, horseGrey: 0xcfc7bd, ox: 0xeadfca,
} as const;
export type PalKey = keyof typeof PAL;
