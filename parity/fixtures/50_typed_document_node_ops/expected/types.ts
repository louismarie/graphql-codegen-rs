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

export type Mutation = {
  __typename?: 'Mutation';
  createTicket: Ticket;
};


export type MutationCreateTicketArgs = {
  priority?: InputMaybe<Priority>;
  title: Scalars['String']['input'];
};

export enum Priority {
  Critical = 'CRITICAL',
  High = 'HIGH',
  Low = 'LOW',
  Medium = 'MEDIUM'
}

export type Query = {
  __typename?: 'Query';
  ticket?: Maybe<Ticket>;
  tickets: Array<Ticket>;
};


export type QueryTicketArgs = {
  id: Scalars['ID']['input'];
};


export type QueryTicketsArgs = {
  filter?: InputMaybe<TicketFilter>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
};

export type Subscription = {
  __typename?: 'Subscription';
  ticketUpdated: Ticket;
};


export type SubscriptionTicketUpdatedArgs = {
  ids: Array<Scalars['ID']['input']>;
};

export type Ticket = {
  __typename?: 'Ticket';
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  priority: Priority;
  score: Scalars['Float']['output'];
  title: Scalars['String']['output'];
};

export type TicketFilter = {
  assigneeId?: InputMaybe<Scalars['ID']['input']>;
  includeClosed?: InputMaybe<Scalars['Boolean']['input']>;
  minScore?: InputMaybe<Scalars['Float']['input']>;
  note?: InputMaybe<Scalars['String']['input']>;
  priorities?: InputMaybe<Array<Priority>>;
};
