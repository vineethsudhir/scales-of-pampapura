import type { BuildOptions, BuilderMap, ModelId } from './types.ts';
import { MONUMENTS } from './monuments.ts';
import { LANDSCAPE } from './landscape.ts';
import { MARKET } from './market.ts';
import { CHARACTERS } from './characters.ts';

export const BUILDERS: BuilderMap<ModelId> = { ...MONUMENTS, ...LANDSCAPE, ...MARKET, ...CHARACTERS };
export const buildModel = (id: ModelId, opts?: BuildOptions) => BUILDERS[id](opts);
export { CATALOG } from './catalog.ts';
export { MAT } from './kit.ts';
