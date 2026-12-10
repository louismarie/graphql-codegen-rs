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
};

export type Deployment = {
  __typename?: 'Deployment';
  commitSha: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  state: DeploymentState;
};

export type DeploymentState =
  | 'FAILED'
  | 'LIVE'
  | 'QUEUED';

export type Query = {
  __typename?: 'Query';
  deployment?: Maybe<Deployment>;
  recentDeployments: Array<Deployment>;
};


export type QueryDeploymentArgs = {
  id: Scalars['ID']['input'];
};

export type DeploymentKeySpecifier = ('commitSha' | 'id' | 'state' | DeploymentKeySpecifier)[];
export type DeploymentFieldPolicy = {
	commitSha?: FieldPolicy<any> | FieldReadFunction<any>,
	id?: FieldPolicy<any> | FieldReadFunction<any>,
	state?: FieldPolicy<any> | FieldReadFunction<any>
};
export type QueryKeySpecifier = ('deployment' | 'recentDeployments' | QueryKeySpecifier)[];
export type QueryFieldPolicy = {
	deployment?: FieldPolicy<any> | FieldReadFunction<any>,
	recentDeployments?: FieldPolicy<any> | FieldReadFunction<any>
};
export type StrictTypedTypePolicies = {
	Deployment?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | DeploymentKeySpecifier | (() => undefined | DeploymentKeySpecifier),
		fields?: DeploymentFieldPolicy,
	},
	Query?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | QueryKeySpecifier | (() => undefined | QueryKeySpecifier),
		fields?: QueryFieldPolicy,
	}
};
export type TypedTypePolicies = StrictTypedTypePolicies & TypePolicies;