/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type AccountFilter = {
  priorities?: Array<Priority> | null | undefined;
  status?: AccountStatus | null | undefined;
};

/** Account lifecycle status */
export type AccountStatus =
  /** Active account */
  | 'ACTIVE'
  | 'PENDING_REVIEW'
  | 'SUSPENDED'
  | '_2FA_REQUIRED';

export type Priority =
  | 'critical'
  | 'high'
  | 'low';

export type ListAccountsQueryVariables = Exact<{
  filter?: AccountFilter | null | undefined;
}>;


export type ListAccountsQuery = { accounts: Array<{ id: string, email: string, status: AccountStatus, priority: Priority | null }> };
