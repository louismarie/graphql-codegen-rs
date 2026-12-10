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

export type Account = {
  __typename?: 'Account';
  email: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  priority?: Maybe<Priority>;
  status: AccountStatus;
};

export type AccountFilter = {
  priorities?: InputMaybe<Array<Priority>>;
  status?: InputMaybe<AccountStatus>;
};

/** Account lifecycle status */
export const AccountStatus = {
  /** Active account */
  Active: 'ACTIVE',
  PendingReview: 'PENDING_REVIEW',
  Suspended: 'SUSPENDED',
  '2FaRequired': '_2FA_REQUIRED'
} as const;

export type AccountStatus = typeof AccountStatus[keyof typeof AccountStatus];
export const Priority = {
  Critical: 'critical',
  High: 'high',
  Low: 'low'
} as const;

export type Priority = typeof Priority[keyof typeof Priority];
export type Query = {
  __typename?: 'Query';
  accounts: Array<Account>;
};


export type QueryAccountsArgs = {
  filter?: InputMaybe<AccountFilter>;
};
