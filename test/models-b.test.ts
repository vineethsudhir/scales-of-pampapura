import { CHARACTERS } from '../src/models/characters.ts';
import { MARKET } from '../src/models/market.ts';
import { checkModels } from './contract.ts';
checkModels({ ...MARKET, ...CHARACTERS });
