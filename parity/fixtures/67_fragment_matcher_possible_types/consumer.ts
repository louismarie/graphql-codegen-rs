import possibleTypesData, { type PossibleTypesResultData } from './possibleTypes';

const check: PossibleTypesResultData = possibleTypesData;
const nodeTypes: string[] = check.possibleTypes['Node'] ?? [];
const searchTypes: string[] = check.possibleTypes['SearchHit'] ?? [];
export const summary = { nodeTypes, searchTypes };
