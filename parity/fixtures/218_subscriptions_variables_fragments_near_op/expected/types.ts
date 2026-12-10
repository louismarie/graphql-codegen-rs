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

export enum BuildStatus {
  Failed = 'FAILED',
  Passed = 'PASSED',
  Queued = 'QUEUED',
  Running = 'RUNNING'
}

export type BuildStep = {
  __typename?: 'BuildStep';
  durationMs?: Maybe<Scalars['Int']['output']>;
  name: Scalars['String']['output'];
  status: BuildStatus;
};

export type BuildUpdate = {
  __typename?: 'BuildUpdate';
  buildId: Scalars['ID']['output'];
  status: BuildStatus;
  steps: Array<BuildStep>;
};

export type Query = {
  __typename?: 'Query';
  build?: Maybe<BuildUpdate>;
};


export type QueryBuildArgs = {
  id: Scalars['ID']['input'];
};

export type Subscription = {
  __typename?: 'Subscription';
  buildProgress: BuildUpdate;
};


export type SubscriptionBuildProgressArgs = {
  buildId: Scalars['ID']['input'];
  verbose?: InputMaybe<Scalars['Boolean']['input']>;
};
