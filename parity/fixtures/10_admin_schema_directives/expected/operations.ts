/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
/**
 * Permissions used by the operations dashboard.
 *
 * Administrators can view the complete audit trail.
 */
export type Role =
  /** May administer the dashboard. */
  | 'ADMIN'
  | 'OPERATOR'
  /** Legacy read-only role. */
  | 'VIEWER';

export type StaffAccountDetailQueryVariables = Exact<{
  id: string | number;
}>;


export type StaffAccountDetailQuery = { staffAccount: { id: string, displayName: string, legacyName: string | null, role: Role } | null };
