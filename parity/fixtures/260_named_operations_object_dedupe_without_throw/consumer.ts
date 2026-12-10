import { namedOperations } from './named-operations';

const a: 'HealthCheck' = namedOperations.Query.HealthCheck;
const b: 'GetVersion' = namedOperations.Query.GetVersion;
export const names = [a, b] as const;
