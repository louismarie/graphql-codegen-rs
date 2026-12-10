import type { FieldPolicy, FieldReadFunction, TypePolicies, TypePolicy } from '@apollo/client/cache';
export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
  DateTime: { input: string; output: string; }
};

export enum BuildStatus {
  Failed = 'FAILED',
  Passed = 'PASSED',
  Queued = 'QUEUED',
  Running = 'RUNNING'
}

export type Incident = {
  __typename?: 'Incident';
  id: Scalars['ID']['output'];
  openedAt: Scalars['DateTime']['output'];
  severity: Severity;
  summary: Scalars['String']['output'];
};

export type PipelineRun = {
  __typename?: 'PipelineRun';
  commitSha: Scalars['String']['output'];
  eligibleForProduction: Scalars['Boolean']['output'];
  environment: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  repository: Repository;
  startedAt: Scalars['DateTime']['output'];
  status: BuildStatus;
};

export type Query = {
  __typename?: 'Query';
  pipelineRun?: Maybe<PipelineRun>;
  repository?: Maybe<Repository>;
};


export type QueryPipelineRunArgs = {
  id: Scalars['ID']['input'];
};


export type QueryRepositoryArgs = {
  fullName: Scalars['ID']['input'];
};

export type Repository = {
  __typename?: 'Repository';
  archived: Scalars['Boolean']['output'];
  createdAt: Scalars['DateTime']['output'];
  defaultBranch: Scalars['String']['output'];
  fullName: Scalars['ID']['output'];
  latestRuns: Array<PipelineRun>;
  openIncidents: Array<Incident>;
};


export type RepositoryLatestRunsArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
};

export enum Severity {
  Sev1 = 'SEV1',
  Sev2 = 'SEV2',
  Sev3 = 'SEV3'
}

export type Subscription = {
  __typename?: 'Subscription';
  incidentOpened: Incident;
};


export type SubscriptionIncidentOpenedArgs = {
  fullName: Scalars['ID']['input'];
};

export type IncidentKeySpecifier = ('id' | 'openedAt' | 'severity' | 'summary' | IncidentKeySpecifier)[];
export type IncidentFieldPolicy = {
	id?: FieldPolicy<any> | FieldReadFunction<any>,
	openedAt?: FieldPolicy<any> | FieldReadFunction<any>,
	severity?: FieldPolicy<any> | FieldReadFunction<any>,
	summary?: FieldPolicy<any> | FieldReadFunction<any>
};
export type PipelineRunKeySpecifier = ('commitSha' | 'eligibleForProduction' | 'environment' | 'id' | 'repository' | 'startedAt' | 'status' | PipelineRunKeySpecifier)[];
export type PipelineRunFieldPolicy = {
	commitSha?: FieldPolicy<any> | FieldReadFunction<any>,
	eligibleForProduction?: FieldPolicy<any> | FieldReadFunction<any>,
	environment?: FieldPolicy<any> | FieldReadFunction<any>,
	id?: FieldPolicy<any> | FieldReadFunction<any>,
	repository?: FieldPolicy<any> | FieldReadFunction<any>,
	startedAt?: FieldPolicy<any> | FieldReadFunction<any>,
	status?: FieldPolicy<any> | FieldReadFunction<any>
};
export type QueryKeySpecifier = ('pipelineRun' | 'repository' | QueryKeySpecifier)[];
export type QueryFieldPolicy = {
	pipelineRun?: FieldPolicy<any> | FieldReadFunction<any>,
	repository?: FieldPolicy<any> | FieldReadFunction<any>
};
export type RepositoryKeySpecifier = ('archived' | 'createdAt' | 'defaultBranch' | 'fullName' | 'latestRuns' | 'openIncidents' | RepositoryKeySpecifier)[];
export type RepositoryFieldPolicy = {
	archived?: FieldPolicy<any> | FieldReadFunction<any>,
	createdAt?: FieldPolicy<any> | FieldReadFunction<any>,
	defaultBranch?: FieldPolicy<any> | FieldReadFunction<any>,
	fullName?: FieldPolicy<any> | FieldReadFunction<any>,
	latestRuns?: FieldPolicy<any> | FieldReadFunction<any>,
	openIncidents?: FieldPolicy<any> | FieldReadFunction<any>
};
export type SubscriptionKeySpecifier = ('incidentOpened' | SubscriptionKeySpecifier)[];
export type SubscriptionFieldPolicy = {
	incidentOpened?: FieldPolicy<any> | FieldReadFunction<any>
};
export type StrictTypedTypePolicies = {
	Incident?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields?: false | IncidentKeySpecifier | (() => undefined | IncidentKeySpecifier),
		fields?: IncidentFieldPolicy,
	},
	PipelineRun?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields?: false | PipelineRunKeySpecifier | (() => undefined | PipelineRunKeySpecifier),
		fields?: PipelineRunFieldPolicy,
	},
	Query?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields?: false | QueryKeySpecifier | (() => undefined | QueryKeySpecifier),
		fields?: QueryFieldPolicy,
	},
	Repository?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields?: false | RepositoryKeySpecifier | (() => undefined | RepositoryKeySpecifier),
		fields?: RepositoryFieldPolicy,
	},
	Subscription?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields?: false | SubscriptionKeySpecifier | (() => undefined | SubscriptionKeySpecifier),
		fields?: SubscriptionFieldPolicy,
	}
};
export type TypedTypePolicies = StrictTypedTypePolicies & TypePolicies;