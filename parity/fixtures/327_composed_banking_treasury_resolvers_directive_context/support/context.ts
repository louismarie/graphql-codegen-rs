export interface BankingContext { traceId: string; }
export type AuthenticatedBankerContext<T = BankingContext> = T & { bankerId: string; roles: string[]; };
