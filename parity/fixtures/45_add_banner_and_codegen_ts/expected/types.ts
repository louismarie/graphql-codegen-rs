/* eslint-disable */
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

export type Query = {
  __typename?: 'Query';
  latestRelease?: Maybe<Release>;
  releases: Array<Release>;
};


export type QueryLatestReleaseArgs = {
  channel?: InputMaybe<ReleaseChannel>;
};

export type Release = {
  __typename?: 'Release';
  channel: ReleaseChannel;
  id: Scalars['ID']['output'];
  publishedAt: Scalars['DateTime']['output'];
  version: Scalars['String']['output'];
};

export enum ReleaseChannel {
  Beta = 'BETA',
  Canary = 'CANARY',
  Stable = 'STABLE'
}
