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

/** Priority scale */
export enum Priority {
  /** Highest urgency */
  Critical = 100,
  High = 50,
  Low = 2,
  Normal = 3
}

export type Query = {
  __typename?: 'Query';
  tickets: Array<Ticket>;
};


export type QueryTicketsArgs = {
  priority?: InputMaybe<Priority>;
  status?: InputMaybe<Status>;
};

export enum Status {
  Done = 0,
  InProgress = 1,
  Open = 2
}

export type Ticket = {
  __typename?: 'Ticket';
  id: Scalars['ID']['output'];
  priority: Priority;
  status: Status;
  title: Scalars['String']['output'];
};
