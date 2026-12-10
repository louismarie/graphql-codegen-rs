export interface GridContext { operatorId: string; }
export type AuthenticatedGridContext<T = GridContext> = T & { role: string; };
export interface RateLimitedContext extends GridContext { remainingQuota: number; }
