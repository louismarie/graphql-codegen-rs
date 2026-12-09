export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
  JSONB: { input: Record<string, unknown>; output: Record<string, unknown>; }
  Numeric: { input: string; output: string; }
  Timestamp: { input: string; output: string; }
  UUID: { input: string; output: string; }
};

export type AnalyticsEvent = {
  __typename?: 'AnalyticsEvent';
  durationMs?: Maybe<Scalars['Int']['output']>;
  eventName: Scalars['String']['output'];
  id: Scalars['UUID']['output'];
  occurredAt: Scalars['Timestamp']['output'];
  properties?: Maybe<Scalars['JSONB']['output']>;
  quantity: Scalars['Int']['output'];
  revenue: Scalars['Numeric']['output'];
  session: Session;
  sessionId: Scalars['UUID']['output'];
};

export type EventAggregate = {
  __typename?: 'EventAggregate';
  aggregate?: Maybe<EventAggregateFields>;
  nodes: Array<AnalyticsEvent>;
};

export type EventAggregateFields = {
  __typename?: 'EventAggregateFields';
  avg?: Maybe<EventAvgFields>;
  count: Scalars['Int']['output'];
  max?: Maybe<EventMinMaxFields>;
  min?: Maybe<EventMinMaxFields>;
  sum?: Maybe<EventSumFields>;
};


export type EventAggregateFieldsCountArgs = {
  columns?: InputMaybe<Array<EventSelectColumn>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

export type EventAvgFields = {
  __typename?: 'EventAvgFields';
  durationMs?: Maybe<Scalars['Float']['output']>;
  quantity?: Maybe<Scalars['Float']['output']>;
  revenue?: Maybe<Scalars['Float']['output']>;
};

export type EventBoolExp = {
  _and?: InputMaybe<Array<EventBoolExp>>;
  _not?: InputMaybe<EventBoolExp>;
  _or?: InputMaybe<Array<EventBoolExp>>;
  durationMs?: InputMaybe<IntComparisonExp>;
  eventName?: InputMaybe<StringComparisonExp>;
  occurredAt?: InputMaybe<TimestampComparisonExp>;
  quantity?: InputMaybe<IntComparisonExp>;
  revenue?: InputMaybe<NumericComparisonExp>;
  session?: InputMaybe<SessionBoolExp>;
};

export enum EventConstraint {
  EventsDedupeKey = 'EVENTS_DEDUPE_KEY',
  EventsPkey = 'EVENTS_PKEY'
}

export type EventInsertInput = {
  durationMs?: InputMaybe<Scalars['Int']['input']>;
  eventName: Scalars['String']['input'];
  id?: InputMaybe<Scalars['UUID']['input']>;
  occurredAt?: InputMaybe<Scalars['Timestamp']['input']>;
  properties?: InputMaybe<Scalars['JSONB']['input']>;
  quantity?: InputMaybe<Scalars['Int']['input']>;
  revenue?: InputMaybe<Scalars['Numeric']['input']>;
  sessionId: Scalars['UUID']['input'];
};

export type EventMinMaxFields = {
  __typename?: 'EventMinMaxFields';
  occurredAt?: Maybe<Scalars['Timestamp']['output']>;
  revenue?: Maybe<Scalars['Numeric']['output']>;
};

export type EventMutationResponse = {
  __typename?: 'EventMutationResponse';
  affected_rows: Scalars['Int']['output'];
  returning: Array<AnalyticsEvent>;
};

export type EventOnConflict = {
  constraint: EventConstraint;
  update_columns: Array<EventUpdateColumn>;
  where?: InputMaybe<EventBoolExp>;
};

export type EventOrderBy = {
  durationMs?: InputMaybe<OrderBy>;
  occurredAt?: InputMaybe<OrderBy>;
  revenue?: InputMaybe<OrderBy>;
};

export enum EventSelectColumn {
  DurationMs = 'DURATION_MS',
  EventName = 'EVENT_NAME',
  Id = 'ID',
  OccurredAt = 'OCCURRED_AT',
  Quantity = 'QUANTITY',
  Revenue = 'REVENUE',
  SessionId = 'SESSION_ID'
}

export type EventSumFields = {
  __typename?: 'EventSumFields';
  durationMs?: Maybe<Scalars['Int']['output']>;
  quantity?: Maybe<Scalars['Int']['output']>;
  revenue?: Maybe<Scalars['Numeric']['output']>;
};

export enum EventUpdateColumn {
  DurationMs = 'DURATION_MS',
  EventName = 'EVENT_NAME',
  Properties = 'PROPERTIES',
  Quantity = 'QUANTITY',
  Revenue = 'REVENUE'
}

export type IntComparisonExp = {
  _eq?: InputMaybe<Scalars['Int']['input']>;
  _gt?: InputMaybe<Scalars['Int']['input']>;
  _gte?: InputMaybe<Scalars['Int']['input']>;
  _in?: InputMaybe<Array<Scalars['Int']['input']>>;
  _is_null?: InputMaybe<Scalars['Boolean']['input']>;
  _lt?: InputMaybe<Scalars['Int']['input']>;
  _lte?: InputMaybe<Scalars['Int']['input']>;
  _neq?: InputMaybe<Scalars['Int']['input']>;
};

export type Mutation = {
  __typename?: 'Mutation';
  insert_events?: Maybe<EventMutationResponse>;
};


export type MutationInsert_EventsArgs = {
  objects: Array<EventInsertInput>;
  on_conflict?: InputMaybe<EventOnConflict>;
};

export type NumericComparisonExp = {
  _eq?: InputMaybe<Scalars['Numeric']['input']>;
  _gt?: InputMaybe<Scalars['Numeric']['input']>;
  _gte?: InputMaybe<Scalars['Numeric']['input']>;
  _is_null?: InputMaybe<Scalars['Boolean']['input']>;
  _lt?: InputMaybe<Scalars['Numeric']['input']>;
  _lte?: InputMaybe<Scalars['Numeric']['input']>;
};

export enum OrderBy {
  Asc = 'ASC',
  AscNullsFirst = 'ASC_NULLS_FIRST',
  AscNullsLast = 'ASC_NULLS_LAST',
  Desc = 'DESC',
  DescNullsFirst = 'DESC_NULLS_FIRST',
  DescNullsLast = 'DESC_NULLS_LAST'
}

export type Query = {
  __typename?: 'Query';
  events: Array<AnalyticsEvent>;
  events_aggregate: EventAggregate;
};


export type QueryEventsArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<EventOrderBy>>;
  where?: InputMaybe<EventBoolExp>;
};


export type QueryEvents_AggregateArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<EventOrderBy>>;
  where?: InputMaybe<EventBoolExp>;
};

export type Session = {
  __typename?: 'Session';
  campaign?: Maybe<Scalars['String']['output']>;
  country: Scalars['String']['output'];
  id: Scalars['UUID']['output'];
  startedAt: Scalars['Timestamp']['output'];
};

export type SessionBoolExp = {
  _and?: InputMaybe<Array<SessionBoolExp>>;
  _not?: InputMaybe<SessionBoolExp>;
  _or?: InputMaybe<Array<SessionBoolExp>>;
  campaign?: InputMaybe<StringComparisonExp>;
  country?: InputMaybe<StringComparisonExp>;
  events?: InputMaybe<EventBoolExp>;
  startedAt?: InputMaybe<TimestampComparisonExp>;
};

export type StringComparisonExp = {
  _eq?: InputMaybe<Scalars['String']['input']>;
  _ilike?: InputMaybe<Scalars['String']['input']>;
  _in?: InputMaybe<Array<Scalars['String']['input']>>;
  _is_null?: InputMaybe<Scalars['Boolean']['input']>;
  _like?: InputMaybe<Scalars['String']['input']>;
  _neq?: InputMaybe<Scalars['String']['input']>;
  _nin?: InputMaybe<Array<Scalars['String']['input']>>;
};

export type TimestampComparisonExp = {
  _eq?: InputMaybe<Scalars['Timestamp']['input']>;
  _gt?: InputMaybe<Scalars['Timestamp']['input']>;
  _gte?: InputMaybe<Scalars['Timestamp']['input']>;
  _is_null?: InputMaybe<Scalars['Boolean']['input']>;
  _lt?: InputMaybe<Scalars['Timestamp']['input']>;
  _lte?: InputMaybe<Scalars['Timestamp']['input']>;
};
