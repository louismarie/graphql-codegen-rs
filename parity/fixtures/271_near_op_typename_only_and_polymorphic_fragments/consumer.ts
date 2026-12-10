import type { PingTypenameQuery } from './health/ping-typename.generated.js';
import type { RunSearchQuery } from './search/run-search.generated.js';

export const check = (p: PingTypenameQuery, s: RunSearchQuery) => [p.__typename, s.search.length];
