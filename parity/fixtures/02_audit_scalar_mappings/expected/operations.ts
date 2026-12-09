/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type AuditFilter = {
  actorId?: string | null | undefined;
  matchingDetails?: Record<string, unknown> | null | undefined;
  minimumSequence?: bigint | null | undefined;
  since: string;
};

export type AuditTrailQueryVariables = Exact<{
  filter: AuditFilter;
}>;


export type AuditTrailQuery = { auditEntries: Array<{ recordedAt: string, actorId: string | null, sequence: bigint, details: Record<string, unknown> | null }> };
