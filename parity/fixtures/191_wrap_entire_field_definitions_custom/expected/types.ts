export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
export type EntireFieldWrapper<T> = T | (() => T);
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
};

export type Metric = {
  readonly __typename?: 'Metric';
  readonly labels: EntireFieldWrapper<Maybe<ReadonlyArray<Scalars['String']['output']>>>;
  readonly name: EntireFieldWrapper<Scalars['String']['output']>;
  readonly note: EntireFieldWrapper<Maybe<Scalars['String']['output']>>;
  readonly value: EntireFieldWrapper<Scalars['Float']['output']>;
};

export type MetricQuery = {
  readonly name: Scalars['String']['input'];
  readonly windowSec?: InputMaybe<Scalars['Int']['input']>;
};

export type Query = {
  readonly __typename?: 'Query';
  readonly metrics: EntireFieldWrapper<ReadonlyArray<Metric>>;
};


export type QueryMetricsArgs = {
  input: MetricQuery;
};
