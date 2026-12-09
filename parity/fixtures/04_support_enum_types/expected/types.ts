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
  tickets: Array<Ticket>;
};


export type QueryTicketsArgs = {
  stages: Array<TicketStage>;
};

export type Ticket = {
  __typename?: 'Ticket';
  id: Scalars['ID']['output'];
  stage: TicketStage;
  subject: Scalars['String']['output'];
};

export type TicketStage =
  | 'CLOSED'
  | 'IN_PROGRESS'
  | 'OPEN'
  | 'Value2'
  | 'inProgress';
