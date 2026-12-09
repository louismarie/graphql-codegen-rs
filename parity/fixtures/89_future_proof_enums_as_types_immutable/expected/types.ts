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

export type AlertChannel = EmailAlert | WebhookAlert | { readonly __typename?: "%other" };

export type EmailAlert = {
  readonly __typename?: 'EmailAlert';
  readonly recipient: Scalars['String']['output'];
};

export type Incident = {
  readonly __typename?: 'Incident';
  readonly channel: AlertChannel;
  readonly id: Scalars['ID']['output'];
  readonly severity: Severity;
};

export type Query = {
  readonly __typename?: 'Query';
  readonly incidents: ReadonlyArray<Incident>;
};


export type QueryIncidentsArgs = {
  severity?: InputMaybe<Severity>;
};

export type Severity =
  | 'CRITICAL'
  | 'HIGH'
  | 'LOW'
  | '%future added value';

export type WebhookAlert = {
  readonly __typename?: 'WebhookAlert';
  readonly endpoint: Scalars['String']['output'];
};
