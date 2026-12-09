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

export type Query = {
  __typename?: 'Query';
  previewRoute: RoutePreview;
};


export type QueryPreviewRouteArgs = {
  coordinates: Array<Array<Scalars['Float']['input']>>;
  notes?: InputMaybe<Array<InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>>>;
};

export type RoutePreview = {
  __typename?: 'RoutePreview';
  segments: Array<RouteSegment>;
  totalKilometers: Scalars['Float']['output'];
};

export type RouteSegment = {
  __typename?: 'RouteSegment';
  checkpoints: Array<Scalars['String']['output']>;
  kilometers: Scalars['Float']['output'];
};
