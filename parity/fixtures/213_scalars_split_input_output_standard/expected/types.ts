export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
  BigInt: { input: number | string; output: bigint; }
  DateTime: { input: string; output: Date; }
  JSON: { input: Record<string, unknown>; output: unknown; }
};

export type Event = {
  __typename?: 'Event';
  budgetCents: Scalars['BigInt']['output'];
  id: Scalars['ID']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  recurrences: Array<Scalars['DateTime']['output']>;
  startsAt: Scalars['DateTime']['output'];
  title: Scalars['String']['output'];
};

export type Mutation = {
  __typename?: 'Mutation';
  scheduleEvent: Event;
};


export type MutationScheduleEventArgs = {
  input: ScheduleEventInput;
};

export type Query = {
  __typename?: 'Query';
  eventsBetween: Array<Event>;
};


export type QueryEventsBetweenArgs = {
  from: Scalars['DateTime']['input'];
  to: Scalars['DateTime']['input'];
};

export type ScheduleEventInput = {
  budgetCents: Scalars['BigInt']['input'];
  metadata?: InputMaybe<Scalars['JSON']['input']>;
  recurrences?: InputMaybe<Array<Scalars['DateTime']['input']>>;
  startsAt: Scalars['DateTime']['input'];
  title: Scalars['String']['input'];
};
