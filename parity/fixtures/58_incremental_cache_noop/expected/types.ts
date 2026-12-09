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

export enum Environment {
  Development = 'DEVELOPMENT',
  Production = 'PRODUCTION',
  Staging = 'STAGING'
}

export type Query = {
  __typename?: 'Query';
  latestRelease?: Maybe<Release>;
  releases: Array<Release>;
};


export type QueryLatestReleaseArgs = {
  environment: Environment;
};


export type QueryReleasesArgs = {
  environment?: InputMaybe<Environment>;
};

export type Release = {
  __typename?: 'Release';
  deployedAt: Scalars['DateTime']['output'];
  environment: Environment;
  id: Scalars['ID']['output'];
  sha256: Scalars['String']['output'];
  version: Scalars['String']['output'];
};
