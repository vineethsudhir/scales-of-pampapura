import { LANDSCAPE } from '../src/models/landscape.ts';
import { MONUMENTS } from '../src/models/monuments.ts';
import { checkModels } from './contract.ts';
checkModels({ ...MONUMENTS, ...LANDSCAPE });
