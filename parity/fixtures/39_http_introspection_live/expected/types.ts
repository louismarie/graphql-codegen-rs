export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
  Timestamp: { input: number; output: number; }
  UUID: { input: string; output: string; }
};

export type Deployment = Resource & {
  __typename?: 'Deployment';
  id: Scalars['UUID']['output'];
  /** @deprecated No longer supported */
  notes?: Maybe<Scalars['String']['output']>;
  service: Service;
  status: DeploymentStatus;
};

export enum DeploymentStatus {
  /** @deprecated Use FAILED */
  Aborted = 'ABORTED',
  Failed = 'FAILED',
  Queued = 'QUEUED',
  Running = 'RUNNING',
  Succeeded = 'SUCCEEDED'
}

export type Mutation = {
  __typename?: 'Mutation';
  triggerDeployment: Deployment;
};


export type MutationTriggerDeploymentArgs = {
  input: TriggerDeploymentInput;
};

export type Query = {
  __typename?: 'Query';
  deployments: Array<Deployment>;
  service?: Maybe<Service>;
};


export type QueryDeploymentsArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  status?: InputMaybe<DeploymentStatus>;
};


export type QueryServiceArgs = {
  id: Scalars['UUID']['input'];
};

export type Resource = {
  id: Scalars['UUID']['output'];
};

export type Service = Resource & {
  __typename?: 'Service';
  id: Scalars['UUID']['output'];
  lastDeployedAt?: Maybe<Scalars['Timestamp']['output']>;
  name: Scalars['String']['output'];
  region: Scalars['String']['output'];
};

export type TriggerDeploymentInput = {
  dryRun?: InputMaybe<Scalars['Boolean']['input']>;
  retries?: Scalars['Int']['input'];
  serviceId: Scalars['UUID']['input'];
};
