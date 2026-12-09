export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
};

export type Query = {
  __typename?: 'Query';
  /**
   * Return an account by ID.
   *
   * The lookup includes accounts pending activation.
   */
  staffAccount?: Maybe<StaffAccount>;
};


export type QueryStaffAccountArgs = {
  id: Scalars['ID']['input'];
};

/**
 * Permissions used by the operations dashboard.
 *
 * Administrators can view the complete audit trail.
 */
export enum Role {
  /** May administer the dashboard. */
  Admin = 'ADMIN',
  Operator = 'OPERATOR',
  /**
   * Legacy read-only role.
   * @deprecated Use OPERATOR.
   */
  Viewer = 'VIEWER'
}

/** An administrative account. */
export type StaffAccount = {
  __typename?: 'StaffAccount';
  /** The name shown in the dashboard. */
  displayName: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  /** @deprecated Use displayName. */
  legacyName?: Maybe<Scalars['String']['output']>;
  role: Role;
};
