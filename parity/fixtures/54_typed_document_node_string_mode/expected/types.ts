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

export type MetricPoint = {
  __typename?: 'MetricPoint';
  ts: Scalars['String']['output'];
  value: Scalars['Float']['output'];
};

export type MetricSeries = {
  __typename?: 'MetricSeries';
  name: Scalars['String']['output'];
  points: Array<MetricPoint>;
  unit: Scalars['String']['output'];
};

export type Query = {
  __typename?: 'Query';
  series?: Maybe<MetricSeries>;
};


export type QuerySeriesArgs = {
  name: Scalars['String']['input'];
  rangeMinutes?: InputMaybe<Scalars['Int']['input']>;
};
